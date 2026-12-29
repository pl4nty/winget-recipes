export default {
	'kunobi-ninja.kache': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'kunobi-ninja',
			repo: 'kache',
		},
		urls: [
			'https://github.com/kunobi-ninja/kache/releases/download/v{version}/kache-x86_64-pc-windows-msvc.zip',
			'https://github.com/kunobi-ninja/kache/releases/download/v{version}/kache-aarch64-pc-windows-msvc.zip',
		],
	}),
	'kunobi-ninja.kache.Unstable': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'kunobi-ninja',
			repo: 'kache',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: [
			'https://github.com/kunobi-ninja/kache/releases/download/v{version}/kache-x86_64-pc-windows-msvc.zip',
			'https://github.com/kunobi-ninja/kache/releases/download/v{version}/kache-aarch64-pc-windows-msvc.zip',
		],
	}),
};
