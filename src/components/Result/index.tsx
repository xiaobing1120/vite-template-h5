import React, { ReactNode } from 'react'
import {
  CheckCircleFill,
  ClockCircleFill,
  CloseCircleFill,
  ExclamationCircleFill,
  InformationCircleFill
} from 'antd-mobile-icons'

import './index.less'

interface ResultProps {
  className?: string;
  status?: 'success' | 'error' | 'info' | 'waiting' | 'warning';
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
}

// 结果页
const Result: React.FC<ResultProps> = (props) => {
  const { className, status = 'info', title, description, icon } = props;

  const statusMap: any = {
    success: <CheckCircleFill/>,
    error: <CloseCircleFill />,
    info: <InformationCircleFill/>,
    waiting: <ClockCircleFill/>,
    warning: <ExclamationCircleFill/>,
  }

  return (
    <div className={`result-components ${className}`}>
      {React.createElement("div", { className: `result-components-icon result-components-icon-${status}`}, icon ? icon : statusMap[status] )}
      {React.createElement("div", { className: `result-components-title`}, title)}
      {React.createElement("div", { className: `result-components-description`}, description)}
    </div>
  )
}
export default Result
