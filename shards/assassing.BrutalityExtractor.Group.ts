function brutalityExtractor(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'hxz393',
			repo: 'BrutalityExtractor',
		},
		urls: [`https://github.com/hxz393/BrutalityExtractor/releases/download/v{version}/${file}.exe`],
	});
}

export default {
	'assassing.BrutalityExtractor': brutalityExtractor('BrutalityExtractor'),
	'assassing.BrutalityExtractor.Cli': brutalityExtractor('BrutalityExtractorCli'),
};
