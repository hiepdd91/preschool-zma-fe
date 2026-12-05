import React from 'react';
import { Spinner } from 'zmp-ui';

const Loading: React.FC = () => (
  <div className="flex justify-center py-12">
    <Spinner visible />
  </div>
);

export default Loading;
