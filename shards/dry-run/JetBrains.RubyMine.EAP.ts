export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=RM&latest=true&type=eap',
		path: 'RM.0.build',
	},
	urls: [
		'https://download.jetbrains.com/ruby/RubyMine-{version}.exe',
		'https://download.jetbrains.com/ruby/RubyMine-{version}-aarch64.exe',
	],
});
