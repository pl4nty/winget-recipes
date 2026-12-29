export default {
	'gittuf.git-remote-gittuf': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'gittuf',
			repo: 'gittuf',
			method: 'api-sort',
			assetRegex:
				/^(?:git\-remote\-gittuf_\d+\.\d+\.\d+_windows_amd64\.exe|git\-remote\-gittuf_\d+\.\d+\.\d+_windows_arm64\.exe)$/i,
		},
	}),
	'gittuf.gittuf': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'gittuf',
			repo: 'gittuf',
		},
		urls: [
			'https://github.com/gittuf/gittuf/releases/download/{github.rawTag}/gittuf_{version}_windows_amd64.exe',
			'https://github.com/gittuf/gittuf/releases/download/{github.rawTag}/gittuf_{version}_windows_arm64.exe',
		],
	}),
};
