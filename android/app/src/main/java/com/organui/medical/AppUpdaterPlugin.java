package com.organui.medical;

import android.app.DownloadManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.Settings;
import androidx.core.content.FileProvider;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.JSObject;

import java.io.File;

@CapacitorPlugin(name = "AppUpdater")
public class AppUpdaterPlugin extends Plugin {
    @PluginMethod
    public void getVersion(PluginCall call) {
        try {
            PackageInfo info = getContext().getPackageManager()
                    .getPackageInfo(getContext().getPackageName(), 0);
            JSObject result = new JSObject();
            result.put("version", info.versionName);
            result.put("versionCode", info.versionCode);
            call.resolve(result);
        } catch (Exception error) {
            call.reject("Unable to read app version", error);
        }
    }

    @PluginMethod
    public void downloadAndInstall(PluginCall call) {
        String url = call.getString("url");
        if (url == null || url.isEmpty()) {
            call.reject("An APK URL is required");
            return;
        }

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                && !getContext().getPackageManager().canRequestPackageInstalls()) {
            Intent settings = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES);
            settings.setData(Uri.parse("package:" + getContext().getPackageName()));
            settings.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(settings);
            call.resolve(new JSObject().put("status", "permission-required"));
            return;
        }

        try {
            DownloadManager manager =
                    (DownloadManager) getContext().getSystemService(Context.DOWNLOAD_SERVICE);
            DownloadManager.Request request = new DownloadManager.Request(Uri.parse(url));
            request.setTitle("OrganUI update");
            request.setDescription("Downloading the latest OrganUI APK");
            request.setMimeType("application/vnd.android.package-archive");
            request.setNotificationVisibility(
                    DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
            request.setDestinationInExternalPublicDir(
                    Environment.DIRECTORY_DOWNLOADS, "OrganUI-update.apk");

            long downloadId = manager.enqueue(request);
            BroadcastReceiver receiver = new BroadcastReceiver() {
                @Override
                public void onReceive(Context context, Intent intent) {
                    long completedId = intent.getLongExtra(
                            DownloadManager.EXTRA_DOWNLOAD_ID, -1);
                    if (completedId != downloadId) return;
                    context.unregisterReceiver(this);

                    Uri downloadUri = manager.getUriForDownloadedFile(downloadId);
                    Uri installUri = downloadUri;
                    try {
                        String localUri = manager.getUriForDownloadedFile(downloadId).toString();
                        if (downloadUri.getScheme() != null
                                && downloadUri.getScheme().equals("content")) {
                            installUri = downloadUri;
                        } else if (downloadUri.getScheme() != null
                                && downloadUri.getScheme().equals("file")) {
                            installUri = FileProvider.getUriForFile(
                                    context,
                                    context.getPackageName() + ".fileprovider",
                                    new File(downloadUri.getPath()));
                        }
                    } catch (Exception ignored) {
                        installUri = downloadUri;
                    }

                    Intent install = new Intent(Intent.ACTION_VIEW);
                    install.setDataAndType(
                            installUri, "application/vnd.android.package-archive");
                    install.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    context.startActivity(Intent.createChooser(install, "Update OrganUI"));
                }
            };
            getContext().registerReceiver(
                    receiver, new IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE));
            call.resolve(new JSObject().put("status", "downloading"));
        } catch (Exception error) {
            call.reject("Unable to download update", error);
        }
    }
}
