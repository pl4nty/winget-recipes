export default {
	'pyRevit.pyRevit': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'pyrevitlabs',
			repo: 'pyRevit',
			tagRegex: /\+\d+$/,
		},
		urls: [
			{
				url: 'https://github.com/pyrevitlabs/pyRevit/releases/download/{github.rawTag}/pyRevit_{version}_admin_signed.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	}),
	'pyRevit.pyRevit.CLI': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'pyrevitlabs',
			repo: 'pyRevit',
			tagRegex: /\+\d+$/,
		},
		urls: [
			'https://github.com/pyrevitlabs/pyRevit/releases/download/{github.rawTag}/pyRevit_CLI_{version}_admin_signed.exe',
			'https://github.com/pyrevitlabs/pyRevit/releases/download/{github.rawTag}/pyRevit_CLI_{version}_signed.exe',
			'https://github.com/pyrevitlabs/pyRevit/releases/download/{github.rawTag}/pyRevit_CLI_{version}_admin_signed.msi',
		],
	}),
};
