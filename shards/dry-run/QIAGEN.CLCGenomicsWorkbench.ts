export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://resources.qiagenbioinformatics.com/manuals/clcgenomicsworkbench/current/index.php?manual=Introduction_CLC_Genomics_Workbench.html',
		regex: /<\/SPAN>\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.clcbio.com/clcgenomicswb/{version}/CLCGenomicsWorkbench_{version|.|_}_64.exe',
	],
});
