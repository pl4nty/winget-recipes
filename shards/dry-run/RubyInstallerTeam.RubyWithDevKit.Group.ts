function rubyWithDevKit(minor: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'oneclick',
			repo: 'rubyinstaller2',
			method: 'api-list',
			tagRegex: new RegExp(String.raw`^RubyInstaller-(?=3\.${minor}\.)`),
			perPage: 100,
		},
		urls: [
			'https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller-devkit-{version}-x86.exe',
			'https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller-devkit-{version}-x64.exe',
		],
	});
}

export default {
	'RubyInstallerTeam.RubyWithDevKit.3.2': rubyWithDevKit('2'),
	'RubyInstallerTeam.RubyWithDevKit.3.3': rubyWithDevKit('3'),
	'RubyInstallerTeam.RubyWithDevKit.3.4': defineShard({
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
	}),
	'RubyInstallerTeam.RubyWithDevKit.4.0': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'oneclick',
			repo: 'rubyinstaller2',
			method: 'api-list',
			tagRegex: /^RubyInstaller-(?=4\.0\.)/,
			perPage: 100,
		},
		urls: [
			'https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller-devkit-{version}-x64.exe',
			{
				url: 'https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller-devkit-{version}-arm.exe',
				overrides: {
					Architecture: 'arm64',
				},
			},
		],
	}),
};
