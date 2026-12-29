export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://files.kotobee.com/author/releases/releases.json',
		path: 'latest',
	},
	urls: [
		'https://files.kotobee.com/author/releases/kotobeeauthor-{version}-win32.exe',
		'https://files.kotobee.com/author/releases/kotobeeauthor-{version}-win64.exe',
	],
});
