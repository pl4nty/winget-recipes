import { defineShard } from 'anthelion';
import { githubClient } from 'anthelion/github';
import { compareVersions } from 'anthelion/helpers';

export default defineShard(async () => {
	const { data: refs } = await githubClient.rest.git.listMatchingRefs({ owner: 'mysql', repo: 'mysql-server', ref: 'tags/mysql-8.4.' });
	const version = refs
		.map(({ ref }) => /^refs\/tags\/mysql-(8\.4\.\d+(?:\.\d+)?)$/.exec(ref)?.[1])
		.filter((tag): tag is string => tag !== undefined)
		.sort(compareVersions)
		.at(-1);
	if (!version) throw new Error('No MySQL 8.4 release tag found');

	return {
		version,
		urls: () => [`https://cdn.mysql.com/Downloads/MySQL-8.4/mysql-${version}-winx64.msi`],
	};
});
