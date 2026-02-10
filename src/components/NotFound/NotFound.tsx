import React from 'react';
import Result from '../Result';
// import { useNavigate } from 'react-router-dom';

import LoadingIcon from '@/assets/loading-icon.gif';

import './index.less';

const NotFound: React.FC = () => {
  // const navigate = useNavigate();
  return (
    <Result
      className="not-found-page"
      icon={
        <img
          src={LoadingIcon}
          style={{ width: '0.8rem', height: '0.8rem' }}
          alt="no-found.gif"
        />
      }
      status="error"
      title="页面丢失了"
      description={
        <div className="tips">
          您所查看的页面已不存在，
        </div>
      }
    />
    // <Result
    //   className="not-found-page"
    //   icon={
    //     <img
    //       src={LoadingIcon}
    //       style={{ width: '0.8rem', height: '0.8rem' }}
    //       alt="no-found.gif"
    //     />
    //   }
    //   status="error"
    //   title="页面丢失了"
    //   description={
    //     <div className="tips">
    //       您所查看的页面已不存在，
    //       <Button
    //         color="warning"
    //         fill="none"
    //         size="small"
    //         onClick={(): void => {
    //           navigate('/home');
    //         }}
    //       >
    //         一键返回首页
    //       </Button>
    //     </div>
    //   }
    // />
  );
};

export default NotFound;
