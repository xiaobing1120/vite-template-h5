import { defineConfig } from 'vite';
import path from 'path';
import fs from 'fs';
import inquirer from 'inquirer';
import react from '@vitejs/plugin-react';
import pkg from './package.json';
import settings from './setting.json'


// 选择要操作的项目
const selectProject = async (command: string): Promise<string> => {
  const directoryPath = './src/pages/'; // 指定要读取的目录路径
  return new Promise((resolve) => {
    fs.readdir(directoryPath, (err, files) => {
      if (err) {
        console.error('项目目录未找到');
        return;
      }

      const projects = files.filter(file => {
        const stat = fs.statSync(`${directoryPath}${file}`);
        return stat.isDirectory()
      })

      if(projects.length === 0) {
        console.error('项目目录不能为空');
      }else{
        inquirer.prompt([
          {
            type: 'list',
            name: 'projectName',
            message: `请选择要${command === 'serve' ? '启动' : '打包'}的项目?`,
            choices: projects.map(item => {
              return {
                name: item,
                value: item
              }
            }),
          } as never
        ]).then(answers => {
          console.log(answers);
          resolve(answers.projectName);
        });

      }

    });
  });
}

// https://vitejs.dev/config/
export default defineConfig(async ({ command, mode }) => {
  console.log(command, mode);
  let projectName: string = '';

  if(process.env.npm_config_buildproject) {
    projectName = process.env.npm_config_buildproject
  }else{
    projectName = await selectProject(command)
  }

  // @ts-ignore
  const config = settings[`${projectName}`];

  return {
    base: `/${pkg.name}/${projectName}`,
    resolve: {
      alias: {
        '@': path.resolve(__dirname, `src`)
      },
    },
    define: {
      __IS_DEV__: mode === 'development', // 是否是开发环境
      __IS_SIT__: mode === 'sit', // 是否是测试环境
      __IS_PROD__: mode === 'production', // 是否是生产环境
      __VERSION__: JSON.stringify(pkg.version), // 版本号
      __BASE_NAME__: JSON.stringify(pkg.name), // 项目名称
      __PROJECT_NAME__: JSON.stringify(projectName), // 当前项目文件夹名称
      __SYSID__: JSON.stringify(config.sysId), // 系统id
      __SUCCESS_CODE__: JSON.stringify(config.successCode || "0000000"), // 成功code
    },
    build: {
      outDir: path.resolve(__dirname, `dist`),
      emptyOutDir: true,
      sourcemap: mode === 'sit',
    },
    plugins: [
      react()
    ],
    server: {
      port: 8000,
      open: true,
      // proxy: {
      //   [`/${setting[`${projectName}`].sysId}`]: {
      //     target: 'https://feishu.hnzycfc.com',
      //     changeOrigin: true,
      //   },
      // },
    },
  }
})
