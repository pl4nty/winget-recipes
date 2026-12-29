function grid(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'The-AI-Grid',
			repo: 'grid-cli',
		},
		urls: [
			`https://github.com/The-AI-Grid/grid-cli/releases/download/{github.rawTag}/${file}_{version}_windows_amd64.zip`,
			`https://github.com/The-AI-Grid/grid-cli/releases/download/{github.rawTag}/${file}_{version}_windows_arm64.zip`,
		],
	});
}

export default {
	'TheInferenceGrid.grid': grid('grid'),
	'TheInferenceGrid.gridprov': grid('gridprov'),
};
