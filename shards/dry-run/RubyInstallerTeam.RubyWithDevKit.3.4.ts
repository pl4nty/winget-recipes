export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oneclick',
		repo: 'rubyinstaller2',
		method: 'api-list',
		tagRegex: /^RubyInstaller-(?=3\.4\.)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller-devkit-{version}-x86.exe',
		'https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller-devkit-{version}-x64.exe',
		{
			url: 'https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller-devkit-{version}-arm.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
