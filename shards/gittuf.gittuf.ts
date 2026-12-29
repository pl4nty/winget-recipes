export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gittuf',
		repo: 'gittuf',
	},
	urls: [
		'https://github.com/gittuf/gittuf/releases/download/{github.rawTag}/gittuf_{version}_windows_amd64.exe',
		'https://github.com/gittuf/gittuf/releases/download/{github.rawTag}/gittuf_{version}_windows_arm64.exe',
	],
});
