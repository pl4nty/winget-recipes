export default {
	'Rnwood.Smtp4dev': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'smtp4dev',
			repo: 'smtp4dev',
		},
		urls: [
			'https://github.com/smtp4dev/smtp4dev/releases/download/{version}/Rnwood.Smtp4dev-win-x64-{version}.zip',
			'https://github.com/smtp4dev/smtp4dev/releases/download/{version}/Rnwood.Smtp4dev-win-arm64-{version}.zip',
		],
	}),
	'Rnwood.Smtp4dev.Desktop': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'smtp4dev',
			repo: 'smtp4dev',
		},
		urls: [
			'https://github.com/smtp4dev/smtp4dev/releases/download/{version}/Rnwood.Smtp4dev.Desktop-win-x64-{version}.zip',
		],
	}),
};
