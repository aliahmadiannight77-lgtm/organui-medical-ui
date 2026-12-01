package com.organui.medical;

import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.content.FileProvider;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.JSObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.FileInputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.zip.ZipInputStream;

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

        ExecutorService executor = Executors.newSingleThreadExecutor();
        executor.execute(() -> {
            try {
                URL updateUrl = new URL(url);
                if (!"https".equalsIgnoreCase(updateUrl.getProtocol())) {
                    throw new java.io.IOException("Only HTTPS update downloads are allowed");
                }
                HttpURLConnection connection =
                        (HttpURLConnection) updateUrl.openConnection();
                connection.setRequestProperty("Accept", "application/vnd.android.package-archive");
                connection.setRequestProperty("User-Agent", "OrganUI-Android-Updater");
                connection.setInstanceFollowRedirects(true);
                connection.setConnectTimeout(15000);
                connection.setReadTimeout(15000);
                connection.connect();
                if (connection.getResponseCode() < 200
                        || connection.getResponseCode() >= 300) {
                    throw new java.io.IOException(
                            "Update download returned HTTP " + connection.getResponseCode());
                }

                File apk = new File(getContext().getCacheDir(), "OrganUI-update.apk");
                apk.delete();
                try (InputStream input = connection.getInputStream();
                     FileOutputStream output = new FileOutputStream(apk)) {
                    byte[] buffer = new byte[8192];
                    int read;
                    long downloaded = 0;
                    while ((read = input.read(buffer)) != -1) {
                        output.write(buffer, 0, read);
                        downloaded += read;
                    }
                    if (downloaded < 1024 * 1024) {
                        throw new java.io.IOException("Downloaded APK is unexpectedly small");
                    }
                } finally {
                    connection.disconnect();
                }

                try (ZipInputStream zip = new ZipInputStream(new FileInputStream(apk))) {
                    if (zip.getNextEntry() == null) {
                        throw new java.io.IOException("Downloaded update is not a valid APK");
                    }
                }

                Uri installUri = FileProvider.getUriForFile(
                        getContext(),
                        getContext().getPackageName() + ".fileprovider",
                        apk);
                Intent install = new Intent(Intent.ACTION_INSTALL_PACKAGE);
                install.setDataAndType(
                        installUri, "application/vnd.android.package-archive");
                install.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                install.putExtra(Intent.EXTRA_NOT_UNKNOWN_SOURCE, true);
                install.putExtra(Intent.EXTRA_RETURN_RESULT, true);
                getContext().startActivity(install);
                call.resolve(new JSObject().put("status", "install-opened"));
            } catch (Exception error) {
                call.resolve(new JSObject()
                        .put("status", "failed")
                        .put("message", error.getMessage()));
            } finally {
                executor.shutdown();
            }
        });
    }
}
