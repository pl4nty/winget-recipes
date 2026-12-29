export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://resources.qiagenbioinformatics.com/manuals/clcmainworkbench/current/index.php?manual=Introduction_CLC_Main_Workbench.html',
		regex: /<\/SPAN>\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.clcbio.com/clcmainwb/{version}/CLCMainWorkbench_{version|.|_}_64.exe'],
});
