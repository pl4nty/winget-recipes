export default {
	'rizukirr.apic': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'rizukirr',
			repo: 'apic',
		},
		urls: [
			'https://github.com/rizukirr/apic/releases/download/v{version}/apic-v{version}-x86_64-pc-windows-msvc.zip',
		],
	}),
	'rizukirr.apic-gui': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'rizukirr',
			repo: 'apic',
		},
		urls: [
			'https://github.com/rizukirr/apic/releases/download/v{version}/apic-gui-v{version}-x86_64.msi',
		],
	}),
};
