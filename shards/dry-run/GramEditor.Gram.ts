export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://codeberg.org/api/v1/repos/GramEditor/gram/releases/latest',
		path: 'tag_name',
	},
	urls: ['https://codeberg.org/GramEditor/gram/releases/download/{version}/Gram-x86_64.exe'],
});
