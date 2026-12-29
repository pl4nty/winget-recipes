function dotsider(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'willibrandon',
			repo: 'dotsider',
		},
		urls: [
			`https://github.com/willibrandon/dotsider/releases/download/{github.rawTag}/dotsider-${file}win-x64.msi`,
			`https://github.com/willibrandon/dotsider/releases/download/{github.rawTag}/dotsider-${file}win-arm64.msi`,
		],
	});
}

export default {
	'willibrandon.dotsider': dotsider(''),
	'willibrandon.dotsider-mcp': dotsider('mcp-'),
};
