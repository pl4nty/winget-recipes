export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://flatassembler.net/download.php',
		regex: /flat assembler (\d+\.\d+\.\d+) for Windows/i,
	},
	urls: ['https://flatassembler.net/fasmw{version|.|}.zip'],
});
