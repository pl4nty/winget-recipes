export default defineShard({
	strategy: async () => {
		const { result } = await Anthelion.ky('https://zoom.us/rest/download?os=win').json<{
			result: { downloadVO: { zoomX64: { version: string; displayVersion: string } } };
		}>();
		const { version, displayVersion } = result.downloadVO.zoomX64;

		return { version: displayVersion, data: { build: version } };
	},
	urls: [
		'https://zoom.us/client/{data.build}/ZoomInstallerFull.exe?archType=x64',
		'https://zoom.us/client/{data.build}/ZoomInstallerFull.exe?archType=winarm64',
	],
});
