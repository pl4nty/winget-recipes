export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Advaith3600',
		repo: 'PowerToys-Run-Currency-Converter',
	},
	urls: [
		'https://github.com/Advaith3600/PowerToys-Run-Currency-Converter/releases/download/v{version}/CurrencyConverter-{version}-x64.exe',
		'https://github.com/Advaith3600/PowerToys-Run-Currency-Converter/releases/download/v{version}/CurrencyConverter-{version}-ARM64.exe',
	],
});
