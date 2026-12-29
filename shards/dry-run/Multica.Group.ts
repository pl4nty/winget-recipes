function multica(file: string, arch: string, extension: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'multica-ai',
			repo: 'multica',
		},
		urls: [
			`https://github.com/multica-ai/multica/releases/download/v{version}/multica-${file}-{version}-windows-${arch}.${extension}`,
			`https://github.com/multica-ai/multica/releases/download/v{version}/multica-${file}-{version}-windows-arm64.${extension}`,
		],
	});
}

export default {
	'Multica.MulticaCLI': multica('cli', 'amd64', 'zip'),
	'Multica.MulticaDesktop': multica('desktop', 'x64', 'exe'),
};
