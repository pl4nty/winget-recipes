export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.azul.com/metadata/v1/zulu/packages/?java_version=26&os=windows&arch=x64&archive_type=msi&java_package_type=jdk&javafx_bundled=true&latest=true&release_status=ga&availability_types=CA',
		path: '0.distro_version.0',
	},
	version: '{data.0.distro_version.0}.{data.0.distro_version.1}.{data.0.distro_version.2}',
	urls: ['{data.0.download_url}'],
});
