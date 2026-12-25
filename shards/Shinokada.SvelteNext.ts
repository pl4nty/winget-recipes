export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shinokada',
		repo: 'svelte-next',
	},
	urls: [
		'https://github.com/shinokada/svelte-next/releases/download/v{version}/svelte-next_{version}_windows_amd64.zip',
		'https://github.com/shinokada/svelte-next/releases/download/v{version}/svelte-next_{version}_windows_arm64.zip',
	],
});
