import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Collapse } from '@mui/material'
import { ReactNode, useEffect, useState } from 'react'
import { ExpandLess, ExpandMore } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { usePermission } from '@/hooks/usePermission'
import { UserInfo } from '@/services/auth/login/type'

const DRAWER_WIDTH = 240

interface AppMenuItem {
  label: string
  key: string
  icon?: ReactNode
  permission?: string
  children?: AppMenuItem[]
}

function filterMenuByPermission(
  items: AppMenuItem[],
  hasPermission: (p: string) => boolean
): AppMenuItem[] {
  return items
    .map((item) => {
      const filteredChildren = item.children
        ? filterMenuByPermission(item.children, hasPermission)
        : undefined

      const isVisible = !item.permission || hasPermission(item.permission)

      if (!isVisible && (!filteredChildren || filteredChildren.length === 0)) {
        return null
      }

      return {
        ...item,
        children: filteredChildren
      }
    })
    .filter(Boolean) as AppMenuItem[]
}

const menuItems: AppMenuItem[] = []

const Sidebar = () => {
  const navigate = useNavigate()
  const [selectedKey, setSelectedKey] = useState<string>(location.pathname)
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({})

  const user: UserInfo = JSON.parse(localStorage.getItem('userInfo')!)
  const { hasPermission } = usePermission(user.roles)
  const filteredItems = filterMenuByPermission(menuItems, hasPermission)

  useEffect(() => {
    setSelectedKey(location.pathname)
  }, [location.pathname])

  const handleMenuClick = (key: string) => {
    navigate(key)
  }

  const handleToggleSubmenu = (key: string) => {
    setOpenSubmenus((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const renderMenuItem = (item: AppMenuItem, depth = 0) => {
    const hasChildren = item.children && item.children.length > 0
    const isSelected = selectedKey === item.key
    const isOpen = openSubmenus[item.key]

    return (
      <div key={item.key}>
        <ListItemButton
          selected={isSelected}
          onClick={() => (hasChildren ? handleToggleSubmenu(item.key) : handleMenuClick(item.key))}
          sx={{ pl: 2 + depth * 2 }}
        >
          {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
          <ListItemText primary={item.label} />
          {hasChildren && (isOpen ? <ExpandLess /> : <ExpandMore />)}
        </ListItemButton>
        {hasChildren && (
          <Collapse in={isOpen} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.children!.map((child) => renderMenuItem(child, depth + 1))}
            </List>
          </Collapse>
        )}
      </div>
    )
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box'
        }
      }}
    >
      <List>{filteredItems.map((item) => renderMenuItem(item))}</List>
    </Drawer>
  )
}

export default Sidebar
