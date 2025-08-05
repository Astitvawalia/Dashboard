import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Rocket, 
  Shield, 
  TrendingUp, 
  Users, 
  BarChart3, 
  Clock, 
  DollarSign,
  CheckCircle,
  Info,
  AlertTriangle,
  Code,
  Wrench,
  Plus,
  RotateCcw,
  Download,
  ShieldCheck,
  Server,
  Tag,
  Megaphone,
  Radio
} from "lucide-react";

interface MainContentProps {
  activeContent: string;
  isLoading: boolean;
}

export default function MainContent({ activeContent, isLoading }: MainContentProps) {
  if (isLoading) {
    return (
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="flex items-center justify-center h-64" data-testid="loading-state">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        </div>
      </main>
    );
  }

  const renderAboutContent = () => (
    <div data-testid="content-about">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">About Our Platform</h1>
        <p className="text-gray-600">Comprehensive developer tools and resources for modern applications.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
              <Rocket className="text-primary h-6 w-6" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Fast Development</h3>
            <p className="text-gray-600 text-sm">Accelerate your development workflow with our optimized tools and APIs.</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
              <Shield className="text-accent h-6 w-6" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Secure by Default</h3>
            <p className="text-gray-600 text-sm">Enterprise-grade security features built into every component and service.</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="w-12 h-12 bg-warning bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="text-warning h-6 w-6" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Scalable Solutions</h3>
            <p className="text-gray-600 text-sm">From prototype to production, our platform grows with your needs.</p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Platform Overview</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 mb-4">Our developer console provides a unified interface for managing your applications, monitoring performance, and accessing comprehensive documentation. Built with modern web technologies and designed for developer productivity.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-accent mt-1 h-5 w-5" />
                <div>
                  <h4 className="font-medium text-gray-900">Real-time Monitoring</h4>
                  <p className="text-sm text-gray-600">Monitor your applications with live metrics and alerts.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-accent mt-1 h-5 w-5" />
                <div>
                  <h4 className="font-medium text-gray-900">API Management</h4>
                  <p className="text-sm text-gray-600">Manage API keys, rate limits, and usage analytics.</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderTechnicalContent = () => (
    <div data-testid="content-technical">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Technical Documentation</h1>
        <p className="text-gray-600">Detailed technical specifications and integration guides.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Code className="mr-2 text-primary h-5 w-5" />
              API Reference
            </h3>
            <div className="space-y-3">
              <div className="block p-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors border border-gray-100">
                <div className="font-medium">REST API v2.0</div>
                <div className="text-gray-500">Complete REST API documentation</div>
              </div>
              <div className="block p-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors border border-gray-100">
                <div className="font-medium">GraphQL API</div>
                <div className="text-gray-500">GraphQL schema and queries</div>
              </div>
              <div className="block p-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors border border-gray-100">
                <div className="font-medium">WebSocket Events</div>
                <div className="text-gray-500">Real-time event documentation</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Wrench className="mr-2 text-accent h-5 w-5" />
              SDKs & Tools
            </h3>
            <div className="space-y-3">
              <div className="p-3 border border-gray-100 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">JavaScript SDK</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">v3.2.1</span>
                </div>
                <p className="text-sm text-gray-600">NPM package for Node.js and browser environments</p>
              </div>
              <div className="p-3 border border-gray-100 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">Python SDK</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">v2.1.0</span>
                </div>
                <p className="text-sm text-gray-600">PyPI package for Python applications</p>
              </div>
              <div className="p-3 border border-gray-100 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">CLI Tool</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Beta</span>
                </div>
                <p className="text-sm text-gray-600">Command-line interface for development workflow</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderBusinessContent = () => (
    <div data-testid="content-business">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Business Intelligence</h1>
        <p className="text-gray-600">Analytics, reporting, and business insights for your applications.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="text-primary h-8 w-8" />
              <span className="text-sm text-green-600 font-medium">↗ 12%</span>
            </div>
            <div className="text-2xl font-bold text-gray-900" data-testid="metric-users">24,853</div>
            <div className="text-sm text-gray-500">Active Users</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <BarChart3 className="text-accent h-8 w-8" />
              <span className="text-sm text-green-600 font-medium">↗ 8%</span>
            </div>
            <div className="text-2xl font-bold text-gray-900" data-testid="metric-api-calls">1.2M</div>
            <div className="text-sm text-gray-500">API Calls</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Clock className="text-warning h-8 w-8" />
              <span className="text-sm text-green-600 font-medium">↗ 5%</span>
            </div>
            <div className="text-2xl font-bold text-gray-900" data-testid="metric-uptime">98.9%</div>
            <div className="text-sm text-gray-500">Uptime</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="text-primary h-8 w-8" />
              <span className="text-sm text-red-600 font-medium">↘ 3%</span>
            </div>
            <div className="text-2xl font-bold text-gray-900" data-testid="metric-revenue">$12.4K</div>
            <div className="text-sm text-gray-500">Monthly Revenue</div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="text-green-600 h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">New user registration spike</div>
                <div className="text-sm text-gray-500">450 new users registered in the last hour</div>
                <div className="text-xs text-gray-400">2 minutes ago</div>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Info className="text-blue-600 h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">API rate limit adjusted</div>
                <div className="text-sm text-gray-500">Enterprise plan limits increased to 10,000 req/min</div>
                <div className="text-xs text-gray-400">15 minutes ago</div>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="text-yellow-600 h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">Scheduled maintenance</div>
                <div className="text-sm text-gray-500">Database optimization scheduled for 2:00 AM UTC</div>
                <div className="text-xs text-gray-400">1 hour ago</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderServiceContent = () => (
    <div data-testid="content-service">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Service Management</h1>
        <p className="text-gray-600">Monitor and manage your services, deployments, and infrastructure.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Server className="mr-2 text-primary h-5 w-5" />
              Active Services
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div>
                    <div className="font-medium text-gray-900">API Gateway</div>
                    <div className="text-sm text-gray-500">Production • v2.3.1</div>
                  </div>
                </div>
                <span className="text-sm text-green-700 font-medium" data-testid="status-api-gateway">Healthy</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div>
                    <div className="font-medium text-gray-900">Database Cluster</div>
                    <div className="text-sm text-gray-500">Production • PostgreSQL 14</div>
                  </div>
                </div>
                <span className="text-sm text-green-700 font-medium" data-testid="status-database">Healthy</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div>
                    <div className="font-medium text-gray-900">Cache Service</div>
                    <div className="text-sm text-gray-500">Production • Redis 6.2</div>
                  </div>
                </div>
                <span className="text-sm text-yellow-700 font-medium" data-testid="status-cache">Warning</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Rocket className="mr-2 text-accent h-5 w-5" />
              Recent Deployments
            </h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 border border-gray-100 rounded-lg">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="text-green-600 h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">API v2.3.1</div>
                  <div className="text-sm text-gray-500">Deployed to production</div>
                  <div className="text-xs text-gray-400">5 minutes ago</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-3 border border-gray-100 rounded-lg">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Info className="text-blue-600 h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">Frontend v1.8.2</div>
                  <div className="text-sm text-gray-500">Deployed to staging</div>
                  <div className="text-xs text-gray-400">1 hour ago</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-3 border border-gray-100 rounded-lg">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="text-green-600 h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">Database Migration</div>
                  <div className="text-sm text-gray-500">Successfully applied schema changes</div>
                  <div className="text-xs text-gray-400">2 hours ago</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">System Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="flex items-center justify-center p-4 h-auto" data-testid="button-deploy">
              <Rocket className="mr-2 h-5 w-5 text-primary" />
              <div className="text-left">
                <div className="font-medium">Deploy</div>
                <div className="text-sm text-gray-500">Push to production</div>
              </div>
            </Button>
            
            <Button variant="outline" className="flex items-center justify-center p-4 h-auto" data-testid="button-rollback">
              <RotateCcw className="mr-2 h-5 w-5 text-warning" />
              <div className="text-left">
                <div className="font-medium">Rollback</div>
                <div className="text-sm text-gray-500">Revert deployment</div>
              </div>
            </Button>
            
            <Button variant="outline" className="flex items-center justify-center p-4 h-auto" data-testid="button-backup">
              <Download className="mr-2 h-5 w-5 text-accent" />
              <div className="text-left">
                <div className="font-medium">Backup</div>
                <div className="text-sm text-gray-500">Create system backup</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderBecomeAffiliateContent = () => (
    <div data-testid="content-become-affiliate">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Become an Affiliate</h1>
        <p className="text-gray-600">Join our affiliate program and earn commissions by promoting our platform.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Commission Structure</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="font-medium">Tier 1 (0-10 referrals)</span>
                <span className="text-green-600 font-bold">15%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Tier 2 (11-25 referrals)</span>
                <span className="text-blue-600 font-bold">20%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                <span className="font-medium">Tier 3 (26+ referrals)</span>
                <span className="text-purple-600 font-bold">25%</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Affiliate Benefits</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-green-500 mt-1 h-5 w-5" />
                <div>
                  <div className="font-medium">Monthly Payouts</div>
                  <div className="text-sm text-gray-500">Get paid every month via PayPal or bank transfer</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-green-500 mt-1 h-5 w-5" />
                <div>
                  <div className="font-medium">Marketing Materials</div>
                  <div className="text-sm text-gray-500">Access to banners, videos, and promotional content</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="text-green-500 mt-1 h-5 w-5" />
                <div>
                  <div className="font-medium">Real-time Analytics</div>
                  <div className="text-sm text-gray-500">Track your referrals and earnings in real-time</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card className="shadow-sm">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Get Started</h3>
          <p className="text-gray-600 mb-6">Ready to start earning? Apply to our affiliate program today and begin promoting our platform.</p>
          <Button className="bg-primary text-white hover:bg-primary/90">
            Apply for Affiliate Program
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderWhitelabeledContent = () => (
    <div data-testid="content-whitelabeled-solutions">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Whitelabeled Solutions</h1>
        <p className="text-gray-600">Customize our platform with your branding and offer it to your customers.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
              <Tag className="text-primary h-6 w-6" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Custom Branding</h3>
            <p className="text-gray-600 text-sm">Apply your logo, colors, and branding across the entire platform.</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
              <Shield className="text-accent h-6 w-6" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Dedicated Infrastructure</h3>
            <p className="text-gray-600 text-sm">Get your own dedicated servers and database instances.</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="w-12 h-12 bg-warning bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
              <Users className="text-warning h-6 w-6" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Multi-tenant Support</h3>
            <p className="text-gray-600 text-sm">Manage multiple clients with isolated environments.</p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Pricing Plans</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-lg p-6">
              <h4 className="font-semibold text-lg mb-2">Standard White Label</h4>
              <div className="text-3xl font-bold text-gray-900 mb-4">$999<span className="text-sm font-normal text-gray-500">/month</span></div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Custom branding and domain</li>
                <li>• Up to 1,000 users</li>
                <li>• Basic customization</li>
                <li>• Email support</li>
              </ul>
            </div>
            <div className="border border-primary rounded-lg p-6 bg-primary bg-opacity-5">
              <h4 className="font-semibold text-lg mb-2">Enterprise White Label</h4>
              <div className="text-3xl font-bold text-gray-900 mb-4">$2,999<span className="text-sm font-normal text-gray-500">/month</span></div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Everything in Standard</li>
                <li>• Unlimited users</li>
                <li>• Advanced customization</li>
                <li>• Dedicated support</li>
                <li>• Custom integrations</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAdCampaignContent = () => (
    <div data-testid="content-ad-campaign">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Ad Campaign Management</h1>
        <p className="text-gray-600">Create, manage, and optimize your advertising campaigns across multiple platforms.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Megaphone className="text-primary h-8 w-8" />
              <span className="text-sm text-green-600 font-medium">↗ 15%</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">847</div>
            <div className="text-sm text-gray-500">Active Campaigns</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="text-accent h-8 w-8" />
              <span className="text-sm text-green-600 font-medium">↗ 22%</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">2.4M</div>
            <div className="text-sm text-gray-500">Impressions</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="text-warning h-8 w-8" />
              <span className="text-sm text-green-600 font-medium">↗ 8%</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">3.2%</div>
            <div className="text-sm text-gray-500">Click Rate</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="text-primary h-8 w-8" />
              <span className="text-sm text-red-600 font-medium">↘ 5%</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">$1.24</div>
            <div className="text-sm text-gray-500">Cost per Click</div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Campaign Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="flex items-center justify-center p-4 h-auto">
              <Plus className="mr-2 h-5 w-5 text-primary" />
              <div className="text-left">
                <div className="font-medium">Create Campaign</div>
                <div className="text-sm text-gray-500">Launch new ad campaign</div>
              </div>
            </Button>
            
            <Button variant="outline" className="flex items-center justify-center p-4 h-auto">
              <BarChart3 className="mr-2 h-5 w-5 text-accent" />
              <div className="text-left">
                <div className="font-medium">Analytics</div>
                <div className="text-sm text-gray-500">View detailed reports</div>
              </div>
            </Button>
            
            <Button variant="outline" className="flex items-center justify-center p-4 h-auto">
              <Wrench className="mr-2 h-5 w-5 text-warning" />
              <div className="text-left">
                <div className="font-medium">Optimize</div>
                <div className="text-sm text-gray-500">Auto-optimize campaigns</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderBroadcastingContent = () => (
    <div data-testid="content-broadcasting">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Broadcasting Services</h1>
        <p className="text-gray-600">Manage live streams, scheduled broadcasts, and content distribution.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Radio className="mr-2 text-primary h-5 w-5" />
              Live Streams
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <div>
                    <div className="font-medium text-gray-900">Main Event Stream</div>
                    <div className="text-sm text-gray-500">1,247 viewers</div>
                  </div>
                </div>
                <span className="text-sm text-red-700 font-medium">LIVE</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                  <div>
                    <div className="font-medium text-gray-900">Secondary Stream</div>
                    <div className="text-sm text-gray-500">Scheduled for 3:00 PM</div>
                  </div>
                </div>
                <span className="text-sm text-gray-600 font-medium">OFFLINE</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Broadcast Settings</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Quality</span>
                <span className="text-sm text-gray-600">1080p 60fps</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Bitrate</span>
                <span className="text-sm text-gray-600">6000 kbps</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Platform</span>
                <span className="text-sm text-gray-600">Multi-platform</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Recording</span>
                <span className="text-sm text-green-600">Enabled</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Broadcast Controls</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button className="bg-red-600 text-white hover:bg-red-700">
              Start Live Stream
            </Button>
            
            <Button variant="outline">
              Schedule Broadcast
            </Button>
            
            <Button variant="outline">
              Upload Content
            </Button>
            
            <Button variant="outline">
              View Analytics
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const getContent = () => {
    switch (activeContent) {
      case "about":
        return renderAboutContent();
      case "technical":
        return renderTechnicalContent();
      case "business":
        return renderBusinessContent();
      case "become-affiliate":
        return renderBecomeAffiliateContent();
      case "whitelabeled-solutions":
        return renderWhitelabeledContent();
      case "service":
        return renderServiceContent();
      case "ad-campaign":
        return renderAdCampaignContent();
      case "broadcasting":
        return renderBroadcastingContent();
      default:
        return renderAboutContent();
    }
  };

  return (
    <main className="flex-1 overflow-auto">
      <div className="p-6 max-w-7xl mx-auto">
        {getContent()}
      </div>
    </main>
  );
}