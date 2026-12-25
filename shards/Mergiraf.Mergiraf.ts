export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://codeberg.org/api/v1/repos/mergiraf/mergiraf/releases/latest',
		path: 'tag_name',
	},
	urls: [
		'https://codeberg.org/mergiraf/mergiraf/releases/download/v{version}/mergiraf_x86_64-pc-windows-gnu.zip',
	],
});
