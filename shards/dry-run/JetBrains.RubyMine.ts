export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=RM&latest=true&type=release',
		path: 'RM.0.version',
	},
	urls: [
		'https://download.jetbrains.com/ruby/RubyMine-{version}.exe',
		'https://download.jetbrains.com/ruby/RubyMine-{version}-aarch64.exe',
	],
});
