import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import App from '../App.vue'

describe('App', () => {
  it('renders the payment setup page', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Set up your payment')
    expect(wrapper.text()).toContain('Start Membership')
  })
})
