export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://fedorapeople.org/groups/virt/virtio-win/direct-downloads/stable-virtio/virtio-win-guest-tools.exe',
		],
		regex: /\/virtio-win-(\d+(?:\.\d+)+-\d+)\/virtio-win-guest-tools\.exe$/i,
	},
	urls: [
		'https://fedorapeople.org/groups/virt/virtio-win/direct-downloads/archive-virtio/virtio-win-{version}/virtio-win-guest-tools.exe',
		'https://fedorapeople.org/groups/virt/virtio-win/direct-downloads/archive-virtio/virtio-win-{version}/virtio-win-gt-x64.msi',
		'https://fedorapeople.org/groups/virt/virtio-win/direct-downloads/archive-virtio/virtio-win-{version}/virtio-win-gt-x86.msi',
	],
});
