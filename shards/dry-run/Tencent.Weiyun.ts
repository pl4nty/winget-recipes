export default defineShard({
	strategy: async () => {
		const config = await Anthelion.ky(
			'https://jsonschema.qpic.cn/2993ffb0f5d89de287319113301f3fca/179b0d35c9b088e5e72862a680864254/config',
		).json<Record<'electron_win64' | 'electron_win32', { version: string }>>();

		return { version: config.electron_win64.version };
	},
	urls: [
		'https://dldir1v6.qq.com/weiyun/electron-update/release/{version}/WeiyunApp-Setup-WIN32-{version}.exe',
		'https://dldir1v6.qq.com/weiyun/electron-update/release/{version}/WeiyunApp-Setup-X64-{version}.exe',
	],
});
