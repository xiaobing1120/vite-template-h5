import React from 'react';
import { useLocation } from 'react-router-dom';
import Result from '../Result';
import queryString from 'query-string';

import './index.less';

// 没有权限
const PermissionDenied: React.FC = () => {
  const location = useLocation();
  const query = queryString.parse(location.search);
  const { title = '', desc = '' } = query;

  return (
    <div className="permission-denied">
      <Result
        status="warning"
        title={title || '您没有权限'}
        description={desc || '请联系管理员配置权限'}
      />
    </div>
  );
};

export default PermissionDenied;
