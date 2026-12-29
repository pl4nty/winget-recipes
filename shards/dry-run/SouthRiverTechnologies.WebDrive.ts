export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://srtcdnstorage.blob.core.windows.net/software/nextgen/webdrive/latest.yml',
	},
});
