export default {
	'ChilliCream.Nitro': defineShard({
		strategy: 'electron-builder',
		electronBuilder: {
			url: 'https://cdn.chillicream.com/app/nitro.yml',
		},
		urls: [
			'https://cdn.chillicream.com/app/Nitro-{version}-win-x64.exe',
			'https://cdn.chillicream.com/app/Nitro-{version}-win-arm64.exe',
		],
	}),
	'ChilliCream.Nitro.CLI': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ChilliCream',
			repo: 'graphql-platform',
		},
		urls: [
			'https://github.com/ChilliCream/graphql-platform/releases/download/{github.rawTag}/nitro-win-x64.zip',
			'https://github.com/ChilliCream/graphql-platform/releases/download/{github.rawTag}/nitro-win-x86.zip',
		],
	}),
};
