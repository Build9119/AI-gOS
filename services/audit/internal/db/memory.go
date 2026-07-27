package db

import (
	"fmt"
	"math/rand"
	"sync"
	"time"

	pb "github.com/ai-gos/protos/ai-gos/v1"
	"google.golang.org/protobuf/types/known/timestamppb"
)

type MemoryStore struct {
	mu     sync.RWMutex
	events []*pb.AuditEvent
	counter int
}

func NewMemoryStore() *MemoryStore { return &MemoryStore{} }

func (s *MemoryStore) Seed() {
	types := []string{"policy_enforced", "risk_detected", "asset_added", "agent_run", "incident_blocked", "compliance_check"}
	statuses := []string{"success", "success", "success", "warning", "error"}
	for i := 0; i < 25; i++ {
		s.counter++
		s.events = append(s.events, &pb.AuditEvent{
			Id: fmt.Sprintf("aev-%08x", s.counter),
			EventType: types[i%len(types)],
			Actor:     []string{"Alice Chen", "System", "Bob Martinez", "System", "Carol Smith"}[i%5],
			Action:    []string{"enforce", "detect", "create", "execute", "block", "scan"}[i%6],
			ResourceType: []string{"policy", "risk", "asset", "agent"}[i%4],
			ResourceId:   fmt.Sprintf("res-%08x", i+1),
			Status:       statuses[i%len(statuses)],
			Message:      fmt.Sprintf("%s event for resource %d", types[i%len(types)], i+1),
			Timestamp:    timestamppb.New(time.Now().Add(-time.Duration(rand.Intn(168))*time.Hour)),
		})
	}
}

func (s *MemoryStore) Record(req *pb.RecordEventRequest) string {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.counter++
	id := fmt.Sprintf("aev-%08x", s.counter)
	s.events = append(s.events, &pb.AuditEvent{
		Id: id, EventType: req.EventType, Actor: req.Actor, Action: req.Action,
		ResourceType: req.ResourceType, ResourceId: req.ResourceId,
		Status: req.Status, Message: req.Message,
		Timestamp: timestamppb.New(time.Now()),
	})
	return id
}

func (s *MemoryStore) RecordRaw(eventType, actor, action, resourceType, resourceId, status, message string) string {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.counter++
	id := fmt.Sprintf("aev-%08x", s.counter)
	s.events = append(s.events, &pb.AuditEvent{
		Id: id, EventType: eventType, Actor: actor, Action: action,
		ResourceType: resourceType, ResourceId: resourceId,
		Status: status, Message: message,
		Timestamp: timestamppb.New(time.Now()),
	})
	return id
}

func (s *MemoryStore) List(req interface{}) ([]*pb.AuditEvent, int) { return s.ListAll() }

func (s *MemoryStore) ListAll() ([]*pb.AuditEvent, int) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.events, len(s.events)
}

func (s *MemoryStore) GetStats() *pb.AuditStatsResponse {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return &pb.AuditStatsResponse{
		TotalEvents:    int64(len(s.events)),
		EventsLast_24H: int64(rand.Intn(20)),
		TopEventTypes:  []string{"policy_enforced", "compliance_check", "risk_detected"},
	}
}
