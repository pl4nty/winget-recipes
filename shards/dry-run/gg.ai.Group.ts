function ggcode(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'topcheer',
			repo: 'ggcode',
		},
		urls: [
			`https://github.com/topcheer/ggcode/releases/download/{github.rawTag}/ggcode${file}_{version}_windows_arm64.msi`,
			`https://github.com/topcheer/ggcode/releases/download/{github.rawTag}/ggcode${file}_{version}_windows_x64.msi`,
		],
	});
}

export default {
	'gg.ai.ggcode-cli': ggcode(''),
	'gg.ai.ggcode-desktop': ggcode('-desktop'),
};
