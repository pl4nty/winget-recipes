function kwok(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'kubernetes-sigs',
			repo: 'kwok',
		},
		urls: [
			`https://github.com/kubernetes-sigs/kwok/releases/download/v{version}/${file}-windows-amd64.exe`,
			`https://github.com/kubernetes-sigs/kwok/releases/download/v{version}/${file}-windows-arm64.exe`,
		],
	});
}

export default {
	'Kubernetes.kwok': kwok('kwok'),
	'Kubernetes.kwokctl': kwok('kwokctl'),
};
