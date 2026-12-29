function gooseCLI(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'aaif-goose',
			repo: 'goose',
		},
		urls: [
			`https://github.com/aaif-goose/goose/releases/download/v{version}/goose-x86_64-pc-windows-msvc${file}.zip`,
		],
	});
}

export default {
	'AgenticAIFoundation.gooseCLI': gooseCLI(''),
	'AgenticAIFoundation.gooseCLI.CUDA': gooseCLI('-cuda'),
};
