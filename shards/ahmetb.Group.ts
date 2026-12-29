function kube(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ahmetb',
			repo: 'kubectx',
		},
		urls: [
			`https://github.com/ahmetb/kubectx/releases/download/{github.rawTag}/${file}_v{version}_windows_arm64.zip`,
			`https://github.com/ahmetb/kubectx/releases/download/{github.rawTag}/${file}_v{version}_windows_armv7.zip`,
			`https://github.com/ahmetb/kubectx/releases/download/{github.rawTag}/${file}_v{version}_windows_x86_64.zip`,
		],
	});
}

export default {
	'ahmetb.kubectx': kube('kubectx'),
	'ahmetb.kubens': kube('kubens'),
};
