function zadjii(tag: string, asset: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'zadjii',
			repo: 'CmdPalExtensions',
			method: 'api-sort',
			tagRegex: new RegExp(String.raw`^${tag}\/v`),
			assetRegex: new RegExp(String.raw`^${asset}_[\d.]+_x64\.msix$`, 'i'),
			kind: 'prerelease',
		},
	});
}

export default {
	'zadjii.HackerNewsforCommandPalette': zadjii('hackernews', 'HackerNewsExtension'),
	'zadjii.MastodonForCmdPal': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'zadjii',
			repo: 'CmdPalExtensions',
			method: 'api-sort',
			tagRegex: /^mastodon\/v/,
			assetRegex: /^MastodonExtension_[\d.]+_x64\.msix$/i,
		},
	}),
	'zadjii.ObsidianNotesExtension': zadjii('obsidian', 'ObsidianExtension'),
	'zadjii.SegoeIcons': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'zadjii',
			repo: 'CmdPalExtensions',
			method: 'api-sort',
			tagRegex: /^icons\/v/,
			assetRegex: /^SegoeIconsExtension_[\d.]+_x64\.msix$/i,
			kind: 'prerelease',
		},
		version: '{version}.0',
	}),
	'zadjii.SpongeBotForCommandPalette': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'zadjii',
			repo: 'CmdPalExtensions',
			method: 'api-sort',
			tagRegex: /^sponge\/v/,
			assetRegex: /^SpongeBotExtension_[\d.]+_x64\.msix$/i,
		},
		version: '{version}.0',
	}),
	'zadjii.TMDBSearch': zadjii('tmdb', 'TmdbExtension'),
};
