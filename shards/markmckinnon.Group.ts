function lLeapp(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'markmckinnon',
			repo: 'lLeapp',
			tagRegex: /^V/,
		},
		urls: [`https://github.com/markmckinnon/lLeapp/releases/download/{github.rawTag}/${file}.exe`],
	});
}

export default {
	'markmckinnon.lLeapp': lLeapp('lleapp'),
	'markmckinnon.lLeappGUI': lLeapp('lleappGUI'),
};
