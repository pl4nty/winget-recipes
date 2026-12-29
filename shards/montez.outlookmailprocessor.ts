// Upstream keeps the leading "v" in PackageVersion (v35) and tags it as vv35,
// so strip exactly one "v" from the tag (Anthelion strips another one from detected versions).
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'kriszty99',
			repo: 'outlook-mail-processor',
		});

		const version = Anthelion.match(release.rawTag, /^v(v\d+(?:\.\d+)*)$/).groups[0];
		const urls = () =>
			release.urls().filter((url) => /\/OutlookMailProcessor_[^/]+_Setup\.exe$/.test(url));

		return { version, data: { tag: version, urls } };
	},
	version: ({ data: { tag } }) => tag,
	urls: ({ data: { urls } }) => urls(),
});
