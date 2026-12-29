function goamd64v(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'MetaCubeX',
			repo: 'mihomo',
		},
		urls: [
			`https://github.com/MetaCubeX/mihomo/releases/download/v{version}/mihomo-windows-amd64-${file}-v{version}.zip`,
		],
	});
}

export default {
	'MetaCubeX.Mihomo': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'MetaCubeX',
			repo: 'mihomo',
		},
		urls: [
			'https://github.com/MetaCubeX/mihomo/releases/download/v{version}/mihomo-windows-386-v{version}.zip',
			'https://github.com/MetaCubeX/mihomo/releases/download/v{version}/mihomo-windows-amd64-v{version}.zip',
			'https://github.com/MetaCubeX/mihomo/releases/download/v{version}/mihomo-windows-arm64-v{version}.zip',
		],
	}),
	'MetaCubeX.Mihomo.GOAMD64v1': goamd64v('v1'),
	'MetaCubeX.Mihomo.GOAMD64v2': goamd64v('v2'),
};
