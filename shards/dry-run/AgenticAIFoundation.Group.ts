function goose(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'aaif-goose',
			repo: 'goose',
		},
		urls: [`https://github.com/aaif-goose/goose/releases/download/v{version}/${file}`],
	});
}

export default {
	'AgenticAIFoundation.gooseACP': goose('goose-acp-x86_64-pc-windows-msvc.zip'),
	'AgenticAIFoundation.gooseCLI': goose('goose-x86_64-pc-windows-msvc.zip'),
	'AgenticAIFoundation.gooseCLI.CUDA': goose('goose-x86_64-pc-windows-msvc-cuda.zip'),
	'AgenticAIFoundation.gooseDesktop': goose('Goose-win32-x64-setup.exe'),
};
