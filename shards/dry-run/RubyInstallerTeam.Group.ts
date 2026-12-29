function ruby(minor: string, file: string) {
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
			`https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller${file}-{version}-x86.exe`,
			`https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller${file}-{version}-x64.exe`,
		],
	});
}

function rubyInstallerTeam(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'oneclick',
			repo: 'rubyinstaller2',
			method: 'api-list',
			tagRegex: /^RubyInstaller-(?=3\.4\.)/,
			perPage: 100,
		},
		urls: [
			`https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller${file}-{version}-x86.exe`,
			`https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller${file}-{version}-x64.exe`,
			{
				url: `https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller${file}-{version}-arm.exe`,
				overrides: {
					Architecture: 'arm64',
				},
			},
		],
	});
}

function rubyInstallerTeamGithubRelease(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'oneclick',
			repo: 'rubyinstaller2',
			method: 'api-list',
			tagRegex: /^RubyInstaller-(?=4\.0\.)/,
			perPage: 100,
		},
		urls: [
			`https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller${file}-{version}-x64.exe`,
			{
				url: `https://github.com/oneclick/rubyinstaller2/releases/download/{github.rawTag}/rubyinstaller${file}-{version}-arm.exe`,
				overrides: {
					Architecture: 'arm64',
				},
			},
		],
	});
}

export default {
	'RubyInstallerTeam.Ruby.3.2': ruby('2', ''),
	'RubyInstallerTeam.Ruby.3.3': ruby('3', ''),
	'RubyInstallerTeam.Ruby.3.4': rubyInstallerTeam(''),
	'RubyInstallerTeam.Ruby.4.0': rubyInstallerTeamGithubRelease(''),
	'RubyInstallerTeam.RubyWithDevKit.3.2': ruby('2', '-devkit'),
	'RubyInstallerTeam.RubyWithDevKit.3.3': ruby('3', '-devkit'),
	'RubyInstallerTeam.RubyWithDevKit.3.4': rubyInstallerTeam('-devkit'),
	'RubyInstallerTeam.RubyWithDevKit.4.0': rubyInstallerTeamGithubRelease('-devkit'),
};
