export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.banyanops.com/app/windows/v3/latest'],
		regex: /\/sonicwallcse-(\d+(?:\.\d+)+)-x64\.exe/i,
	},
	urls: [
		'https://www.banyanops.com/app/releases/sonicwallcse-{version}-x64.exe',
		'https://www.banyanops.com/app/releases/sonicwallcse-{version}-x64.msi',
		'https://www.banyanops.com/app/releases/sonicwallcse-{version}-arm64.exe',
		'https://www.banyanops.com/app/releases/sonicwallcse-{version}-arm64.msi',
	],
});
