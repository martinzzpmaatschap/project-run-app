import React from 'react';
import { ArrowRight, Zap, Shield, Globe, Users, Cpu, Lock } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Roadmap() {
  const { state } = useAppContext();

  const features = [
    {
      icon: Zap,
      title: 'Mesh Network Integration',
      description: 'LoRaWAN-based decentralized communication network for areas without traditional infrastructure.',
      status: 'In Development',
      timeline: 'Q3 2024'
    },
    {
      icon: Shield,
      title: 'Biometric Trust Verification',
      description: 'Advanced biometric analysis to detect stress patterns and enhance report authenticity.',
      status: 'Research Phase',
      timeline: 'Q4 2024'
    },
    {
      icon: Lock,
      title: 'Quantum-Resistant Security',
      description: 'Future-proof encryption and identity verification protocols resistant to quantum computing threats.',
      status: 'Planning',
      timeline: 'Q1 2025'
    },
    {
      icon: Globe,
      title: 'Global Network Expansion',
      description: 'Interconnected regional threat response networks with cross-border coordination capabilities.',
      status: 'Vision',
      timeline: 'Q2 2025'
    },
    {
      icon: Cpu,
      title: 'AI Threat Prediction',
      description: 'Machine learning models for predictive threat analysis and early warning systems.',
      status: 'Research',
      timeline: 'Q3 2025'
    },
    {
      icon: Users,
      title: 'Community Resilience',
      description: 'Social coordination tools for community-driven emergency response and mutual aid.',
      status: 'Concept',
      timeline: 'Q4 2025'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Development': return 'text-green-400 bg-green-900/20 border-green-500/30';
      case 'Research Phase': return 'text-blue-400 bg-blue-900/20 border-blue-500/30';
      case 'Planning': return 'text-orange-400 bg-orange-900/20 border-orange-500/30';
      default: return 'text-gray-400 bg-gray-900/20 border-gray-500/30';
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <ArrowRight className="w-8 h-8 text-blue-400" />
          <h1 className="text-3xl font-bold text-white">What's Next</h1>
        </div>
        <p className="text-gray-400 text-lg">
          The future of decentralized threat response and community resilience.
        </p>
      </div>

      {/* Vision Statement */}
      <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/30 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-white mb-4">Our Vision</h2>
        <p className="text-gray-300 text-lg leading-relaxed mb-6">
          Building a world where communities can respond to threats instantly, accurately, and collectively. 
          The RUN protocol represents a fundamental shift from centralized emergency systems to decentralized, 
          community-driven threat response networks that work even when traditional infrastructure fails.
        </p>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2 text-blue-400">
            <Shield className="w-5 h-5" />
            <span className="text-sm">Decentralized</span>
          </div>
          <div className="flex items-center space-x-2 text-green-400">
            <Zap className="w-5 h-5" />
            <span className="text-sm">Resilient</span>
          </div>
          <div className="flex items-center space-x-2 text-purple-400">
            <Users className="w-5 h-5" />
            <span className="text-sm">Community-Driven</span>
          </div>
        </div>
      </div>

      {/* Development Roadmap */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Development Roadmap</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-gray-800 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(feature.status)}`}>
                        {feature.status}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm mb-3 leading-relaxed">
                      {feature.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Target: {feature.timeline}</span>
                      <div className="w-16 h-1 bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            feature.status === 'In Development' ? 'bg-green-400 w-3/4' :
                            feature.status === 'Research Phase' ? 'bg-blue-400 w-1/2' :
                            feature.status === 'Planning' ? 'bg-orange-400 w-1/4' :
                            'bg-gray-600 w-1'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Current Network Stats */}
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Current Network Status</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2 animate-pulse">
              {state.meshNetwork.totalNetworkNodes}
            </div>
            <p className="text-gray-400 text-sm">Active Nodes</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">
              {state.trustedCircle.length * 23}
            </div>
            <p className="text-gray-400 text-sm">Verified Users</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-400 mb-2">
              {state.alerts.length * 47}
            </div>
            <p className="text-gray-400 text-sm">Total Reports</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">96%</div>
            <p className="text-gray-400 text-sm">Network Uptime</p>
          </div>
        </div>
      </div>

      {/* Join the Network */}
      <div className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border border-green-500/30 rounded-lg p-8 text-center">
        <h3 className="text-2xl font-bold text-white mb-4">Join the Network</h3>
        <p className="text-gray-300 mb-6">
          Become part of the decentralized threat response network. Help build resilient communities 
          through collective intelligence and mutual aid.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors">
            Register as Node Operator
          </button>
          <a 
            href="https://devpost.com/software/project-run" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-8 py-3 border border-blue-500 text-blue-400 hover:bg-blue-900/20 rounded-lg font-medium transition-colors inline-block"
          >
            Developer Documentation
          </a>
        </div>
      </div>

      {/* Technical Specifications */}
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Technical Foundation</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="text-white font-medium mb-2">Network Architecture</h4>
            <ul className="text-gray-400 space-y-1">
              <li>• Mesh topology with LoRaWAN integration</li>
              <li>• Decentralized consensus mechanisms</li>
              <li>• Edge computing for local processing</li>
              <li>• Redundant communication pathways</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-2">Security & Privacy</h4>
            <ul className="text-gray-400 space-y-1">
              <li>• End-to-end encryption protocols</li>
              <li>• Zero-knowledge verification systems</li>
              <li>• Distributed identity management</li>
              <li>• Privacy-preserving biometrics</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}