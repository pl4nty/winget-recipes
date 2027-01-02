import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// The Windows MSIs are uploaded some days after a release is published.
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'llvm',
		repo: 'llvm-project',
		sortByVersion: true,
		tagRegex: '^llvmorg-',
		assetRegex: '^LLVM-[\\d.]+-(?:win64|woa64)\\.msi$',
	});

	return {
		version: release.version,
		urls: () => release.urls().map((url) => ({ url, architecture: url.endsWith('-woa64.msi') ? ('arm64' as const) : ('x64' as const) })),
	};
});
