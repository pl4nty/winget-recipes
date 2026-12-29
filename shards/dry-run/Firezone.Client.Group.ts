export default {
	'Firezone.Client.GUI': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'firezone',
			repo: 'firezone',
			method: 'api-list',
			tagRegex: /^gui-client-(?=\d)/,
			perPage: 100,
		},
		urls: [
			'https://github.com/firezone/firezone/releases/download/{github.rawTag}/firezone-client-gui-windows_{version}_x86_64.msi',
			'https://github.com/firezone/firezone/releases/download/{github.rawTag}/firezone-client-gui-windows_{version}_aarch64.msi',
		],
	}),
	'Firezone.Client.Headless': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'firezone',
			repo: 'firezone',
			method: 'api-list',
			perPage: 100,
			tagRegex: /^headless-client-/,
		},
		urls: [
			'https://github.com/firezone/firezone/releases/download/{github.rawTag}/firezone-client-headless-windows_{version}_x86_64.exe',
		],
	}),
};
