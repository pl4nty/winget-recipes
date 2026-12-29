export default {
	'Xiaomi.MiMoCode': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'XiaomiMiMo',
			repo: 'MiMo-Code',
		},
		urls: [
			'https://github.com/XiaomiMiMo/MiMo-Code/releases/download/v{version}/mimocode-windows-x64.zip',
			'https://github.com/XiaomiMiMo/MiMo-Code/releases/download/v{version}/mimocode-windows-arm64.zip',
		],
	}),
	'Xiaomi.MiMoCode.Baseline': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'XiaomiMiMo',
			repo: 'MiMo-Code',
		},
		urls: [
			'https://github.com/XiaomiMiMo/MiMo-Code/releases/download/v{version}/mimocode-windows-x64-baseline.zip',
		],
	}),
};
