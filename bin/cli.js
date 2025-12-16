#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import ug from 'ug-locations';

const program = new Command();

program
  .name('ug-locations-cli')
  .description('CLI tool for searching Uganda\'s administrative locations')
  .version('1.0.0');

// Search command
program
  .command('search <query>')
  .description('Search for locations in Uganda')
  .option('-l, --limit <number>', 'limit number of results', '10')
  .option('-j, --json', 'output in JSON format')
  .action((query, options) => {
    const results = ug.search(query, { limit: parseInt(options.limit) });

    if (options.json) {
      console.log(JSON.stringify(results, null, 2));
      return;
    }

    if (results.length === 0) {
      console.log(chalk.yellow('No locations found for query:', query));
      return;
    }

    console.log(chalk.blue(`Found ${results.length} location(s) for "${query}":\n`));

    results.forEach((loc, index) => {
      const path = `${loc.district} → ${loc.subcounty} → ${loc.parish} → ${loc.village}`;
      console.log(`${index + 1}. ${chalk.green(path)}`);
    });
  });

// Districts command
program
  .command('districts')
  .description('List all districts in Uganda')
  .option('-j, --json', 'output in JSON format')
  .action((options) => {
    const districts = ug.getDistricts();

    if (options.json) {
      console.log(JSON.stringify(districts, null, 2));
      return;
    }

    console.log(chalk.blue(`All ${districts.length} districts in Uganda:\n`));
    districts.forEach((district, index) => {
      console.log(`${index + 1}. ${chalk.green(district)}`);
    });
  });

// Subcounties command
program
  .command('subcounties <district>')
  .description('List all subcounties in a district')
  .option('-j, --json', 'output in JSON format')
  .action((district, options) => {
    const subcounties = ug.getSubcountiesInDistrict(district);

    if (subcounties.length === 0) {
      console.log(chalk.yellow(`No subcounties found for district: ${district}`));
      return;
    }

    if (options.json) {
      console.log(JSON.stringify(subcounties, null, 2));
      return;
    }

    console.log(chalk.blue(`Subcounties in ${district.toUpperCase()}:\n`));
    subcounties.forEach((subcounty, index) => {
      console.log(`${index + 1}. ${chalk.green(subcounty)}`);
    });
  });

// Path command
program
  .command('path <village>')
  .description('Get the full administrative path for a village')
  .action((village) => {
    const path = ug.getPath(village);
    if (!path) {
      console.log(chalk.yellow(`Village not found: ${village}`));
      return;
    }
    console.log(chalk.green(path));
  });

program.parse();