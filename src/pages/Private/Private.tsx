import { Suspense } from 'react'
import { Navigate, Route } from 'react-router-dom'
import { RoutesWithNotFound } from '@/utils'
import { PrivateRoutes } from '@/models'
import { PermissionGuard } from '@/guards/permission.guard'
import { ModuleGuard } from '@/guards/module.guard'
import { publicRoutes, protectedRoutes } from './routes.config'
import Loading from '@/components/Loading'
import { ModuloListener } from '@/modules/modulo/components/ModuloListener'

function Private() {
  return (
    <>
      <ModuloListener />
      <RoutesWithNotFound>
        <>
          <Route path="/" element={<Navigate to={PrivateRoutes.DASHBOARD} />} />

        {publicRoutes.map(({ path, Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <Suspense fallback={<Loading loading />}>
                <Component />
              </Suspense>
            }
          />
        ))}

        {protectedRoutes.map(({ path, Component, permission, featureKey }) => (
          <Route
            key={path}
            path={path}
            element={
              <ModuleGuard featureKey={featureKey}>
                <PermissionGuard permission={permission}>
                  <Suspense fallback={<Loading loading />}>
                    <Component />
                  </Suspense>
                </PermissionGuard>
              </ModuleGuard>
            }
          />
        ))}
        </>
      </RoutesWithNotFound>
    </>
  )
}

export default Private
