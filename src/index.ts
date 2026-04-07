#!/usr/bin/env node

import { Command } from 'commander';

const program = new Command();

program
    .name("bradley")
    .description("Education & Workforce Development @ IBM Quantum (opinions and views are my own)")
    .version("1.1.0")
    .action((str, options) => {
        console.log("");
        console.log("Bradley Holt leads education and workforce development partnerships for quantum computing at IBM (opinions and views are his own)");
        console.log("");
        console.log("LinkedIn: <https://www.linkedin.com/in/bradleyholt>");
        console.log("GitHub: <https://www.github.com/bradley-holt>");
    });

program.parse();
