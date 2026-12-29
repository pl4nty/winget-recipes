export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://resources.qiagenbioinformatics.com/manuals/clcservercommandlinetools/current/index.php?manual=Introduction.html',
		regex: /<\/SPAN>\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.clcbio.com/CLCServerCommandLineTools/{version}/CLCServerCommandLineTools_{version|.|_}.exe',
	],
});
