// The Windows zip is a GitLab upload linked from the release description,
// under a per-upload hash, so read it from the latest release.
type Release = {
	tag_name: string;
	description: string;
	_links: { self: string };
};

export default defineShard({
	strategy: async () => {
		const [release]: Release[] = await fetch(
			'https://gitlab.com/api/v4/projects/3655713/releases?per_page=1',
		).then((response) => response.json());
		if (!release) throw new Error('No mtn release found');
		const {
			captures: { version },
		} = Anthelion.match(release.tag_name, /^v(?<version>\d+(?:\.\d+)+)$/);
		const {
			captures: { path },
		} = Anthelion.match(
			release.description,
			/\((?<path>\/uploads\/[0-9a-f]+\/mtn-[^)]*-win64\.zip)\)/,
		);

		return { version, data: { path, release } };
	},
	urls: ({ data: { path } }) => [{ url: `https://gitlab.com/-/project/3655713${path}` }],
	releaseNotes: ({ data: { release } }) => ({ releaseNotesUrl: release._links.self }),
});
