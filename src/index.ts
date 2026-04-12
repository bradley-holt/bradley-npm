#!/usr/bin/env node

import { Command } from 'commander';
import pkg from '../package.json' with { type: "json"};
import fs from 'fs'
import YAML from 'yaml'
import wrap from 'word-wrap';

const program = new Command();

program
    .name("bradley")
    .description("A portable, dynamic digital business card and portfolio at the command line.")
    .version(pkg.version)
    .action((str, options) => {
        const file = fs.readFileSync('./data/data.yaml', 'utf8');
        const data = YAML.parse(file);
        console.log("");
        console.log(wrap(data.about.bio, {width: 120}));
        console.log("");
        for (const social of data.contact.social) {
            console.log(`${social.title}: <${social.url}>`);
        }
    });

program.parse();
